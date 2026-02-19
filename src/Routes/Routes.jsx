import { createBrowserRouter } from "react-router-dom";
import PatientListPage from "../Components/Pages/PatientListPage";
import PatientData from "../Components/UI/PatientData";
import PatientForm from "../Components/UI/PatientForm";
const router = createBrowserRouter([
  {
    path: "/",
    element: <PatientListPage />,
  },
  {
    path: "/patientsData/:id",
    element: <PatientData />,
  },
  {
    path: "/addPatient",
    element: <PatientForm />
  }
]);

export default router;
