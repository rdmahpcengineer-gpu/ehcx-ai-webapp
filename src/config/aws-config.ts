// AWS Cognito Configuration
// Replace these values with your actual Cognito User Pool details
export const awsConfig = {
  Auth: {
    Cognito: {
      userPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID || 'us-east-1_XXXXXXXXX',
      userPoolClientId: import.meta.env.VITE_COGNITO_CLIENT_ID || 'xxxxxxxxxxxxxxxxxxxxxxxxxx',
      signUpVerificationMethod: 'code' as const,
      loginWith: {
        email: true,
        phone: false,
        username: false,
      },
    },
  },
};

// API Gateway endpoints
export const apiConfig = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || 'https://api.ehcx.ai',
};
