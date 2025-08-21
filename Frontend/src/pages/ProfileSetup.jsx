import React, { useState, useEffect } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const GENDER = {
  MALE: "Male",
  FEMALE: "Female",
  TRANSGENDER: "Transgender"
};

const MARITALSTATUS = {
  SINGLE: "Single",
  MARRIED: "Married",
  WIDOW: "Widow",
  DIVERSED: "Diversed"
};

const STATE = {
  ANDHRA_PRADESH: "Andhra Pradesh",
  ARUNACHAL_PRADESH: "Arunachal Pradesh",
  ASSAM: "Assam",
  BIHAR: "Bihar",
  CHHATTISGARH: "Chhattisgarh",
  GOA: "Goa",
  GUJARAT: "Gujarat",
  HARYANA: "Haryana",
  HIMACHAL_PRADESH: "Himachal Pradesh",
  JHARKHAND: "Jharkhand",
  KARNATAKA: "Karnataka",
  KERALA: "Kerala",
  MADHYA_PRADESH: "Madhya Pradesh",
  MAHARASHTRA: "Maharashtra",
  MANIPUR: "Manipur",
  MEGHALAYA: "Meghalaya",
  MIZORAM: "Mizoram",
  NAGALAND: "Nagaland",
  ODISHA: "Odisha",
  PUNJAB: "Punjab",
  RAJASTHAN: "Rajasthan",
  SIKKIM: "Sikkim",
  TAMIL_NADU: "Tamil Nadu",
  TELANGANA: "Telangana",
  TRIPURA: "Tripura",
  UTTAR_PRADESH: "Uttar Pradesh",
  UTTARAKHAND: "Uttarakhand",
  WEST_BENGAL: "West Bengal",
  ANDAMAN_AND_NICOBAR_ISLANDS: "Andaman and Nicobar Islands",
  CHANDIGARH: "Chandigarh",
  DADRA_AND_NAGAR_HAVELI_AND_DAMAN_AND_DIU: "Dadra and Nagar Haveli and Daman and Diu",
  LAKSHADWEEP: "Lakshadweep",
  DELHI: "Delhi",
  PUDUCHERRY: "Puducherry",
  JAMMU_AND_KASHMIR: "Jammu and Kashmir",
  LADAKH: "Ladakh"
};

const AREATYPE = {
  RURAL: "Rural",
  URBAN: "Urban",
  SEMIURBAN: "Semi-Urban"
};

const CASTE = {
  SC: "SC",
  ST: "ST",
  OBC: "OBC",
  MBC: "MBC",
  BC: "BC",
  GENERAL: "General"
};

const RELIGION = {
  HINDU: "Hindu",
  MUSLIM: "Muslim",
  CHRISTIAN: "Christian"
};

const EDUCATIONALQUALIFICATION = {
  FIFTH: "5th",
  TENTH: "10th",
  TWELFTH: "12th",
  UG: "UG",
  PG: "PG"
};

const ANNUALINCOME = {
  LESSTHAN_10K: "< 10000",
  TENTOTWENTY: "10K - 20K",
  TWENTYTOTHIRTY: "20K - 30K",
  THIRTYTOFOURTY: "30K - 40K"
};

const UserDetails = () => {
  const navigate = useNavigate();
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    dob: { month: '', day: '', year: '' },
    gender: '',
    maritalStatus: '',
    state: '',
    areaType: '',
    caste: '',
    religion: '',
    educationalQualification: '',
    annualIncome: '',
    student: false,
    farmer: false,
    exServiceMan: false,
    startUp: false,
    disability: false,
    sportsMan: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      setFormData((prevData) => ({
        ...prevData,
        [name]: checked,
      }));
    } else if (name.startsWith('dob.')) {
      const field = name.split('.')[1];
      setFormData((prevData) => ({
        ...prevData,
        dob: {
          ...prevData.dob,
          [field]: value,
        },
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };
  
  useEffect(() => {
  const fetchUserDetail = async () => {
    try {
      const token = localStorage.getItem('token');
      const userId = localStorage.getItem('userId'); 

      const response = await api.get(`/userDetail/id?userId=${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

          if (response.data) {
            // Ensure all fields are always defined for controlled inputs
            const safeData = {
              fullName: response.data.fullName || '',
              dob: response.data.dob && typeof response.data.dob === 'object'
                ? {
                    month: response.data.dob.month || '',
                    day: response.data.dob.day || '',
                    year: response.data.dob.year || ''
                  }
                : { month: '', day: '', year: '' },
              gender: response.data.gender || '',
              maritalStatus: response.data.maritalStatus || '',
              state: response.data.state || '',
              areaType: response.data.areaType || '',
              caste: response.data.caste || '',
              religion: response.data.religion || '',
              educationalQualification: response.data.educationalQualification || '',
              annualIncome: response.data.annualIncome || '',
              student: !!response.data.student,
              farmer: !!response.data.farmer,
              exServiceMan: !!response.data.exServiceMan,
              startUp: !!response.data.startUp,
              disability: !!response.data.disability,
              sportsMan: !!response.data.sportsMan,
            };
            setFormData(safeData);
            setIsEditMode(true);
          }
    } catch (err) {
      console.log('No existing user detail. Will use POST.');
      setIsEditMode(false); 
    }
  };

  fetchUserDetail();
}, []);


  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
  let userId = null;

  if (!token) {
    alert('User not authenticated!');
    return;
  }

  try {
    const decoded = jwtDecode(token);
    userId = decoded.userId || decoded.id || decoded._id;

    console.log("User ID from token:", userId);
  } catch (error) {
    console.error("Error decoding token:", error);
    alert("Invalid token!");
    return;
  }

  // Combine day, month, and year into a valid ISO date string
  const { day, month, year } = formData.dob;
  if (!day || !month || !year) {
    alert("Please select a valid date of birth.");
    return;
  }

  const formattedMonth = String(month).padStart(2, '0');
  const formattedDay = String(day).padStart(2, '0');
  const isoDate = `${year}-${formattedMonth}-${formattedDay}T00:00:00.000Z`;

  const postData = {
    userId: userId,
    dateOfBirth: isoDate,
    gender: formData.gender,
    maritalStatus: formData.maritalStatus,
    state: formData.state,
    areaType: formData.areaType,
    caste: formData.caste,
    religion: formData.religion,
    educationalQualification: formData.educationalQualification,
    student: !!formData.student,
    farmer: !!formData.farmer,
    startUp: !!formData.startUp,
    disability: !!formData.disability,
    exServiceMan: !!formData.exServiceMan,
    sportsMan: !!formData.sportsMan,
    annualIncome: formData.annualIncome
  };

  try {
    // Check if user already has details using /api/user/id
    const userRes = await api.get('/user/id', { id: userId });
    const hasDetails = userRes.data && userRes.data.data && userRes.data.data.details === true;

    if (hasDetails) {
      // Use PUT to update
      await api.put(`/userDetail/update`, postData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      alert('User details updated successfully!');
      navigate('/dashboard');
    } else {
      // Use POST to create
      await api.post('/userDetail/create', postData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      alert('User details saved successfully!');
      navigate('/dashboard');
    }
  } catch (err) {
    console.error('Error saving user details:', err);
    alert('Failed to save user details. Please try again.');
  }
  
};

// try {
//     const getResponse = await api.get(`/userDetail/id?userId=${userId}`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     await api.post(`/userDetail/create`, postData, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     alert('User details updated successfully!');
//      navigate('/dashboard');
//   } catch (getError) {
//     if (getError.response && getError.response.status === 404) {
//       try {
//         await api.post('/userDetail/create', postData, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         alert('User details saved successfully!');
//         navigate('/dashboard');
//       } catch (postError) {
//         console.error('POST Error:', postError);
//         alert('Failed to save user details. Please try again.');
//       }
//     } else {
//       console.error('GET Error:', getError);
//       alert('Failed to fetch user status. Please try again.');
//     }
//   }



  return (
    <>
      <Header />
      <main className="flex items-center justify-center min-h-screen bg-[#003D3F] text-white py-10">
        <form onSubmit={handleSubmit} className="bg-[#003D3F] rounded-lg shadow-lg p-6 md:p-10 w-full max-w-lg">
          {/* Full Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium">Full Name</label>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full px-4 py-2 mt-1 border rounded-md bg-white text-black"
            />
          </div>

          {/* Date of Birth */}
          <div className="mb-4">
            <label className="block text-sm font-medium">Date of Birth</label>
            <div className="flex space-x-2">
              <select name="dob.month" value={formData.dob.month} onChange={handleChange} className="bg-white text-black px-2 py-1 rounded border">
                <option value="">Month</option>
                {[...Array(12)].map((_, i) => (
                  <option key={i} value={i + 1}>{i + 1}</option>
                ))}
              </select>
              <select name="dob.day" value={formData.dob.day} onChange={handleChange} className="bg-white text-black px-2 py-1 rounded border">
                <option value="">Day</option>
                {[...Array(31)].map((_, i) => (
                  <option key={i} value={i + 1}>{i + 1}</option>
                ))}
              </select>
              <select name="dob.year" value={formData.dob.year} onChange={handleChange} className="bg-white text-black px-2 py-1 rounded border">
                <option value="">Year</option>
                {[...Array(100)].map((_, i) => (
                  <option key={i} value={2025 - i}>{2025 - i}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Gender */}
          <SelectField name="gender" label="Gender" options={GENDER} value={formData.gender} onChange={handleChange} />

          {/* Marital Status */}
          <SelectField name="maritalStatus" label="Marital Status" options={MARITALSTATUS} value={formData.maritalStatus} onChange={handleChange} />

          {/* State */}
          <SelectField name="state" label="State" options={STATE} value={formData.state} onChange={handleChange} />

          {/* Area Type */}
          <SelectField name="areaType" label="Area Type" options={AREATYPE} value={formData.areaType} onChange={handleChange} />

          {/* Caste */}
          <SelectField name="caste" label="Caste / Category" options={CASTE} value={formData.caste} onChange={handleChange} />

          {/* Religion */}
          <SelectField name="religion" label="Religion" options={RELIGION} value={formData.religion} onChange={handleChange} />

          {/* Educational Qualification */}
          <SelectField name="educationalQualification" label="Educational Qualification" options={EDUCATIONALQUALIFICATION} value={formData.educationalQualification} onChange={handleChange} />

          {/* Annual Income */}
          <SelectField name="annualIncome" label="Annual Income" options={ANNUALINCOME} value={formData.annualIncome} onChange={handleChange} />

          {/* Checkboxes */}
          <CheckboxField label="Student" name="student" checked={formData.student} onChange={handleChange} />
          <CheckboxField label="Farmer" name="farmer" checked={formData.farmer} onChange={handleChange} />
          <CheckboxField label="Start Up" name="startUp" checked={formData.startUp} onChange={handleChange} />
          <CheckboxField label="Ex-Service Man" name="exServiceMan" checked={formData.exServiceMan} onChange={handleChange} />
          <CheckboxField label="Disability" name="disability" checked={formData.disability} onChange={handleChange} />
          <CheckboxField label="Sports Person" name="sportsMan" checked={formData.sportsMan} onChange={handleChange} />

          {/* Submit */}
          <button type="submit" className="mt-4 w-full bg-[#3CFFE2] hover:bg-[#289489] text-white px-4 py-2 rounded-md font-medium">
            Submit
          </button>
        </form>
      </main>
      <Footer />
    </>
  );
};

// Helper Components
const SelectField = ({ name, label, options, value, onChange }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium">{label}</label>
    <select name={name} value={value} onChange={onChange} className="w-full px-4 py-2 mt-1 border rounded-md bg-white text-black">
      <option value="">Select {label}</option>
      {Object.entries(options).map(([key, val]) => (
        <option key={key} value={val}>{val}</option>
      ))}
    </select>
  </div>
);

const CheckboxField = ({ label, name, checked, onChange }) => (
  <div className="flex items-center mb-2">
    <input type="checkbox" name={name} checked={checked} onChange={onChange} className="mr-2" />
    <label className="text-sm">{label}</label>
  </div>
);

export default UserDetails;
