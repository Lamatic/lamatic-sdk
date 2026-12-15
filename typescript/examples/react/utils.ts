import { Lamatic } from 'lamatic'

// Obtain a short-lived access token from your authenticated backend.
export function createLamaticClient(accessToken: string) {
  return new Lamatic({
    endpoint: 'your-project-endpoint',
    projectId: 'your-project-id',
    accessToken,
  })
}
