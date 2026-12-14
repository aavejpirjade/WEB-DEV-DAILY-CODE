import { useState } from "react";
import { useForm } from "react-hook-form";

import PersonalInfo from "./pages/PersonalInfo";
import Address from "./pages/Address";
import Education from "./pages/Education";
import Preferences from "./pages/Preferences";
import Review from "./pages/Review";
import ProgressBar from "./components/ProgressBar";
import Sidebar from "./components/Sidebar";

function App() {
  const [step, setStep] = useState(1);

  const methods = useForm({
    mode: "onBlur",
    defaultValues: {},
  });

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const onSubmit = (data) => {
    console.log(data);

    alert("🎉 Registration Successful!");
  };

  return (
    <div className="dashboard">
      <Sidebar step={step} setStep={setStep} />

      <div className="main-content">
        <h1>Multi-Step Registration Form</h1>

        <ProgressBar step={step} />

        <form onSubmit={methods.handleSubmit(onSubmit)}>
          {step === 1 && <PersonalInfo methods={methods} />}
          {step === 2 && <Address methods={methods} />}
          {step === 3 && <Education methods={methods} />}
          {step === 4 && <Preferences methods={methods} />}
          {step === 5 && <Review methods={methods} setStep={setStep} />}

          <div className="buttons">
            {step > 1 && (
              <button type="button" onClick={prevStep}>
                Previous
              </button>
            )}

            {step < 5 ? (
              <button type="button" onClick={nextStep}>
                Next
              </button>
            ) : (
              <button type="submit">Submit</button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
