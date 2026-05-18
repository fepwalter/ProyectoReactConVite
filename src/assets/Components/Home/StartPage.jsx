import styler from './StartPage.module.css'

const StartPage = () => {
  return (
    <div className={styler.StartContainer}>
      <h1>Welcome to the Start Page</h1>
      <p>This is the initial page users see when they visit the site.</p>
    </div>
  )
}

export default StartPage;