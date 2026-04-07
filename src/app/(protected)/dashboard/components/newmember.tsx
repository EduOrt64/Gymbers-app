import React, { useState } from 'react';

export default function AddMemberForm() {
  const [formData, setFormData] = useState({
    memberName: '',
    email: '',
    postalCode: '',
    address: '',
    startDate: '',
    typeOfID: '',
    endDate: '',
    idNumber: '',
    subscriptionStatus: '',
    subscriptionType: '',
    amountToPay: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    // Here you can send formData to your backend or database
  };

  return (
    <form className="space-y-6 p-6 bg-white rounded-lg shadow-md max-w-md" onSubmit={handleSubmit}>
      {/* Member Name */}
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Member Name *</legend>
        <input
          type="text"
          name="memberName"
          className="input"
          placeholder="Type full name"
          value={formData.memberName}
          onChange={handleChange}
          required
        />
      </fieldset>

      {/* Email */}
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Email *</legend>
        <input
          type="email"
          name="email"
          className="input"
          placeholder="example@mail.com"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </fieldset>

      {/* Postal Code */}
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Postal Code</legend>
        <input
          type="text"
          name="postalCode"
          className="input"
          placeholder="Type postal code"
          value={formData.postalCode}
          onChange={handleChange}
        />
      </fieldset>

      {/* Address */}
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Address</legend>
        <input
          type="text"
          name="address"
          className="input"
          placeholder="Type address"
          value={formData.address}
          onChange={handleChange}
        />
      </fieldset>

      {/* Start Date */}
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Start Date *</legend>
        <input
          type="date"
          name="startDate"
          className="input"
          value={formData.startDate}
          onChange={handleChange}
          required
        />
      </fieldset>

      {/* Type of ID */}
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Type of ID *</legend>
        <select
          name="typeOfID"
          className="input"
          value={formData.typeOfID}
          onChange={handleChange}
          required
        >
          <option value="">--None--</option>
          <option value="passport">Passport</option>
          <option value="nationalID">National ID</option>
          <option value="driverLicense">Driver License</option>
        </select>
      </fieldset>

      {/* End Date */}
      <fieldset className="fieldset">
        <legend className="fieldset-legend">End Date</legend>
        <input
          type="date"
          name="endDate"
          className="input"
          value={formData.endDate}
          onChange={handleChange}
        />
      </fieldset>

      {/* ID Number */}
      <fieldset className="fieldset">
        <legend className="fieldset-legend">ID Number *</legend>
        <input
          type="text"
          name="idNumber"
          className="input"
          placeholder="Type ID number"
          value={formData.idNumber}
          onChange={handleChange}
          required
        />
      </fieldset>

      {/* Subscription Status */}
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Subscription Status *</legend>
        <select
          name="subscriptionStatus"
          className="input"
          value={formData.subscriptionStatus}
          onChange={handleChange}
          required
        >
          <option value="">--None--</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="pending">Pending</option>
        </select>
      </fieldset>

      {/* Subscription Type */}
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Subscription Type *</legend>
        <select
          name="subscriptionType"
          className="input"
          value={formData.subscriptionType}
          onChange={handleChange}
          required
        >
          <option value="">--None--</option>
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
          <option value="trial">Trial</option>
        </select>
      </fieldset>

      {/* Amount to Pay */}
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Amount to Pay *</legend>
        <input
          type="number"
          name="amountToPay"
          className="input"
          placeholder="0.00"
          value={formData.amountToPay}
          onChange={handleChange}
          required
        />
      </fieldset>

      {/* Submit Button */}
      <button type="submit" className="btn btn-primary w-full">
        Add Member
      </button>
    </form>
  );
}
