import type {
	IDataObject,
	IExecuteFunctions,
	IHttpRequestOptions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	JsonObject,
} from 'n8n-workflow';

import { NodeApiError, NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

export class VerificarEmail implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Verificar Email',
		name: 'verificarEmail',
		icon: { light: 'file:email.svg', dark: 'file:email.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["email"]}}',
		description: 'Verify email addresses using emailable.com',
		defaults: {
			name: 'Verificar Email',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'verificarEmailApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Email Address',
				name: 'email',
				type: 'string',
				required: true,
				placeholder: 'name@email.com',
				default: '',
				description: 'The email address to verify',
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const email = (this.getNodeParameter('email', i) as string).trim();

				if (email === '') {
					throw new NodeOperationError(this.getNode(), 'The email address is empty', {
						itemIndex: i,
					});
				}

				const options: IHttpRequestOptions = {
					method: 'GET',
					url: 'https://api.emailable.com/v1/verify',
					qs: {
						email,
					},
					headers: {
						Accept: 'application/json',
					},
					json: true,
				};

				const response = (await this.helpers.httpRequestWithAuthentication.call(
					this,
					'verificarEmailApi',
					options,
				)) as IDataObject;

				returnData.push({
					json: {
						...response,
						deliverable: response.state === 'deliverable',
					},
					pairedItem: { item: i },
				});
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { error: (error as Error).message },
						pairedItem: { item: i },
					});
					continue;
				}
				throw new NodeApiError(this.getNode(), error as JsonObject, { itemIndex: i });
			}
		}

		return [returnData];
	}
}
