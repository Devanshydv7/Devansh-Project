import features from "../../../data/features";

function PersonalDetails({ formData, setFormData }) {
  const inputClass =
    "w-full border border-gray-300 rounded px-4 py-2 focus:ring-2 focus:ring-blue-500";

  return (
  
    <div className="grid grid-cols-1 gap-4">
     <label>Email<span className="text-red-500">*</span></label>
  <input
    className={inputClass}
    value={formData.email}
    onChange={(e) =>
      setFormData({ ...formData, email: e.target.value })
    }
  />

    <label>Address<span className="text-red-500">*</span></label>
  <input
    className={inputClass}
    value={formData.address}
    onChange={(e) =>
      setFormData({ ...formData, address: e.target.value })
    }
  />

      <label>Address 1</label>
  <input
    className={inputClass}
    value={formData.address1}
    onChange={(e) =>
      setFormData({ ...formData, address1: e.target.value })
    }
    placeholder="Enter address"
  />

          <label>Pincode<span className="text-red-500">*</span></label>
  <input
    className={inputClass}
    value={formData.Pincode}
    onChange={(e) =>
      setFormData({ ...formData, Pincode: e.target.value })
    }
    placeholder="Pincode"
  />

     <label className="text-sm font-medium text-gray-700">
    State<span className="text-red-500">*</span>
  </label>

  <select
    className={inputClass}
    value={formData.state}
    onChange={(e) =>
      setFormData({ ...formData, state: e.target.value })
    }
  >
    <option value="">Select State</option>
    <option value="Delhi">Delhi</option>
    <option value="Maharashtra">Maharashtra</option>
    <option value="Uttar Pradesh">Uttar Pradesh</option>
  </select>
      
      <label className="text-sm font-medium text-gray-700">
    State<span className="text-red-500">*</span>
  </label>

  <select
    className={inputClass}
    value={formData.city}
    onChange={(e) =>
      setFormData({ ...formData, city: e.target.value })
    }
  >
    <option value="">Select City</option>
    <option value="Delhi">Delhi</option>
    <option value="Meerut">Meerut</option>
    <option value="Muzaffarnagar">Muzaffarnagar</option>
  </select>
    </div>

   
   
  );
}

export default PersonalDetails;
