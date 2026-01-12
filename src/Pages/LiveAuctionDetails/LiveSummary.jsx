import ImageGallery from "../CarDetails/components/ImageGallery";
import CarDetailsInfo from "../CarDetails/components/CarDetailsInfo";
import VehicleOverview from "../CarDetails/components/VehicleOverview";
import InspectionReportCard from "../CarDetails/components/InspectionReportCard";
import LiveCarSummary from "./component/LiveCarSummary";

import { index, carsimilar } from "./index";
import CarSimilar from "./component/CarSimilar";


function LiveSummary() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      
  
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
       
        <div className="lg:col-span-2 ">
          <ImageGallery images={index.images} />
        </div>

    
        <div>
            <div>
          <LiveCarSummary data={index.summary} />
          </div>
          <div>
           <InspectionReportCard
          data={index.inspectionReport}
        />
        </div>
        </div>

        {/* <div className="mt-10">
       
      </div> */}
      </div>

     
      {/* <div className="mt-10">
        <InspectionReportCard
          data={carDetailsData.inspectionReport}
        />
      </div> */}

      
      <div className="mt-10">
        <VehicleOverview data={index.overview} />
      </div>

     
      <div className="mt-10">
        <CarDetailsInfo data={index.details} />
      </div>

      <div><CarSimilar cars={ carsimilar }/></div>

    </section>
  );
}

export default LiveSummary;