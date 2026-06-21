import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import MedicineForm from '../components/MedicineForm.jsx';
import api from '../services/api.js';

export default function AddMedicine() {
  const navigate = useNavigate();
  const submit = async (payload) => {
    await api.post('/medicines', payload);
    toast.success('Medicine added');
    navigate('/medicines');
  };
  return (
    <>
      <h4 className="mb-3">Add Medicine</h4>
      <MedicineForm submitLabel="Save Medicine" onSubmit={submit} />
    </>
  );
}
