

function CarDetails({ formData, setFormData }) {
  const inputClass =
    "w-full border border-gray-300 rounded px-4 py-2 focus:ring-2 focus:ring-blue-500";

  return (

     
    <div className="grid grid-cols-1 gap-4">
       <label>Registration Number<span className="text-red-500">*</span></label>
  <input
    className={inputClass}
    value={formData.registrationNumber}
    onChange={(e) =>
      setFormData({ ...formData, registrationNumber: e.target.value })
    }
  />

          <label>Registration Year<span className="text-red-500">*</span></label>
  <input
    className={inputClass}
    value={formData.registrationYear}
    onChange={(e) =>
      setFormData({ ...formData, registrationYear: e.target.value })
    }
  />
      
      <label>No of Owners<span className="text-red-500">*</span></label>
     <select
    className={inputClass}
    value={formData.owners}
    onChange={(e) =>
      setFormData({ ...formData, owners: e.target.value })
    }
  >
    <option value="">No of owners</option>
    
  </select>

          <label>KiloMeters Driven<span className="text-red-500">*</span></label>
  <input
    className={inputClass}
    value={formData.kmsDriven}
    onChange={(e) =>
      setFormData({ ...formData, kmsDriven: e.target.value })
    }
  />
      

      <label>Exterior color<span className="text-red-500">*</span></label>
     <select
    className={inputClass}
    value={formData.color}
    onChange={(e) =>
      setFormData({ ...formData, color: e.target.value })
    }
  >
    <option value="">Select color</option>
    
  </select>


      <label>Registration State<span className="text-red-500">*</span></label>
     <select
    className={inputClass}
    value={formData.regState}
    onChange={(e) =>
      setFormData({ ...formData, regState: e.target.value })
    }
  >
    <option value="">Select State</option>
    
  </select>

       <label>Registration City<span className="text-red-500">*</span></label>
     <select
    className={inputClass}
    value={formData.regCity}
    onChange={(e) =>
      setFormData({ ...formData, regCity: e.target.value })
    }
  >
    <option value="">Select City</option>
    
  </select>

       <label>Insurance Type<span className="text-red-500">*</span></label>
     <select
    className={inputClass}
    value={formData.insurance}
    onChange={(e) =>
      setFormData({ ...formData, insurance: e.target.value })
    }
  >
    <option value="">Select Type</option>
    
  </select>

           <label>Expected Price<span className="text-red-500">*</span></label>
  <input
    className={inputClass}
    value={formData.expectedPrice}
    onChange={(e) =>
      setFormData({ ...formData, expectedPrice: e.target.value })
    }
  />
    </div>


    
  );
}

export default CarDetails;
