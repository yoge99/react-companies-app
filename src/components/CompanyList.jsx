import { useContext } from "react";
import { CompanyContext } from "../context/CompanyContext";

const CompanyList = () => {
  const { companies } = useContext(CompanyContext);

  return (
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr className="bg-gray-100">
          <th className="border border-gray-300 px-4 py-2">Name</th>
          <th className="border border-gray-300 px-4 py-2">Location</th>
          <th className="border border-gray-300 px-4 py-2">Industry</th>
        </tr>
      </thead>
      <tbody>
        {companies.map((c) => (
          <tr key={c.id}>
            <td className="border px-4 py-2">{c.name}</td>
            <td className="border px-4 py-2">{c.location}</td>
            <td className="border px-4 py-2">{c.industry}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CompanyList;
