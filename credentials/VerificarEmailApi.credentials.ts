import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class VerificarEmailApi implements ICredentialType {
	name = 'verificarEmailApi';
	displayName = 'Verificar Email API';
	icon: Icon = { light: 'file:email.svg', dark: 'file:email.dark.svg' };
	documentationUrl = 'https://emailable.com/docs/api';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: {
				password: true,
			},
			required: true,
			default: '',
			description: 'The API key from your emailable.com dashboard',
		},
	];
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			qs: {
				api_key: '={{$credentials.apiKey}}',
			},
		},
	};
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.emailable.com/v1',
			url: '/account',
		},
	};
}
