import { Button, PageHead } from '../components/Kit'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <>
      <PageHead title={<>This loop <span>doesn’t close.</span></>} lede="There’s no page at this address." />
      <p className="actions pad"><Button href="/">Go to the home page</Button></p>
    </>
  )
}
