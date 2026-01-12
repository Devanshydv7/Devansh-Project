import { AiFillStar } from "react-icons/ai";
import { FaFilePdf } from "react-icons/fa";

function InspectionReportCard({ data }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl px-6 py-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
      
     
      <div className="flex-1">
        <h2 className="text-lg font-semibold text-gray-900 mb-1">
          {data.title}
        </h2>

        <p className="text-sm text-gray-600 mb-4 max-w-xl">
          {data.description}
        </p>

        <div className="flex items-center gap-1 text-blue-600 text-sm font-semibold">
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <span className="ml-2 text-gray-700 font-medium">
            {data.rating}
          </span>
        </div>
      </div>

    
      <a
        href={data.reportUrl}
        download
        className="flex items-center gap-3 border border-gray-300 rounded-xl px-5 py-3 text-sm font-semibold text-gray-800 hover:border-blue-600 hover:text-blue-700 transition"
      >
        <FaFilePdf className="text-red-500 text-lg" />
        Download Report
      </a>
    </div>
  );
}

export default InspectionReportCard;
