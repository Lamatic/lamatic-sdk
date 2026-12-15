import { lamaticClient } from './utils'

export default function Page() {
  async function executeFlow() {
    'use server'

    const flowId = process.env.LAMATIC_FLOW_ID
    if (!flowId) throw new Error('Set LAMATIC_FLOW_ID')
    const response = await lamaticClient.executeFlow(flowId, { prompt: 'hello' })
    console.log(response)
  }

  return (
    <form action={executeFlow}>
      <button type="submit">Execute Flow</button>
    </form>
  )
}
