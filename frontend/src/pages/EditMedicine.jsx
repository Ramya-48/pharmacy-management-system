import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import MedicineForm from '../components/MedicineForm.jsx';
import api from '../services/api.js';

export default function EditMedicine() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [medicine, setMedicine] = useState(null);

  useEffect(() => {
    api.get(`/medicines/${id}`).then((response) => setMedicine(response.data));
  }, [id]);

  const submit = async (payload) => {
    await api.put(`/medicines/${id}`, payload);
    toast.success('Medicine updated');
    navigate('/medicines');
  };

  if (!medicine) return <LoadingSpinner />;
  return (
    <>
      <h4 className="mb-3">Edit Medicine</h4>
      <MedicineForm initialValue={medicine} submitLabel="Update Medicine" onSubmit={submit} />
    </>
  );
}
