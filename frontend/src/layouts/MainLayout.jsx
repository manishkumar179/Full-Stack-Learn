import Navbar from "../components/Navbar";

const MainLayout = ({ children }) => {
  return (
    <div>
      <Navbar />

      <div className="p-5">{children}</div>
    </div>
  );
};

export default MainLayout;
