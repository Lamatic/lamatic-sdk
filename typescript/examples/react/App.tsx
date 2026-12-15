import { createLamaticClient } from './utils'

export default function App({ accessToken }: { accessToken: string }) {
  async function executeFlow() {
    const client = createLamaticClient(accessToken)
    const response = await client.executeFlowPoll('your-flow-id', { prompt: 'hello' })
    console.log(response)
  }

  return <button onClick={executeFlow}>Execute Flow</button>
}
