import ImageGallery from "./components/ImageGallery";
import CarSummary from "./components/CarSummary";
import InspectionReportCard from "./components/InspectionReportCard";
import VehicleOverview from "./components/VehicleOverview";
import CarDetailsInfo from "./components/CarDetailsInfo";

import { carDetailsData , similarCars } from "./CarDetails.data";
import SimilarCars from "./components/SimilarCars";

function CarDetails() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      
  
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
       
        <div className="lg:col-span-2 ">
          <ImageGallery images={carDetailsData.images} />
        </div>

    
        <div>
            <div>
          <CarSummary data={carDetailsData.summary} />
          </div>
          <div>
           <InspectionReportCard
          data={carDetailsData.inspectionReport}
        />
        </div>
        </div>
      </div>

     
     

      
      <div className="mt-10">
        <VehicleOverview data={carDetailsData.overview} />
      </div>

     
      <div className="mt-10">
        <CarDetailsInfo data={carDetailsData.details} />
      </div>
      

      <div><SimilarCars cars={similarCars}/></div>
    </section>
    
  );
}

export default CarDetails;
