import CompanyList from "../components/CompanyList";
import Filters from "../components/Filters";

const Home = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Companies Directory</h1>
      <Filters />
      <CompanyList />
    </div>
  );
};

export default Home;
