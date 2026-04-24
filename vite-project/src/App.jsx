import Alert from "./components/Alert";

function App() {
  return (
    <div className="container">

      <div className="row">
        <Alert type="success" variant="filled"
          title="Payment processed"
          message="Transaction ID: #14402" />

        <Alert type="success" variant="light"
          title="Payment processed"
          message="Transaction ID: #14402" />
      </div>

      <div className="row">
        <Alert type="warning" variant="filled"
          title="Connection failed"
          message="Check your Internet connection" />

        <Alert type="warning" variant="light"
          title="Connection failed"
          message="Check your Internet connection" />
      </div>

      <div className="row">
        <Alert type="info" variant="filled"
          title="Update available"
          message="Version 2.1.0 ready to install" />

        <Alert type="info" variant="light"
          title="Update available"
          message="Version 2.1.0 ready to install" />
      </div>

      <div className="row">
        <Alert type="error" variant="filled"
          title="Something went wrong"
          message="Please try again later" />

        <Alert type="error" variant="light"
          title="Something went wrong"
          message="Please try again later" />
      </div>

    </div>
  );
}

export default App;