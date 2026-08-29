import React from "react";
import NavBar from "../components/layout/NavBar";
import { Footer } from "../components/layout/Footer";

const MyLibraryPage = () => {
  const [toggleOn, setToggleOn] = React.useState(false);

  const switchToggleSideBar = () => {
    setToggleOn((prev) => !prev);
  };

  const handleAddAlbum = () => {
    console.log("Add Album clicked");
  };

  const handleViewLibrary = () => {
    console.log("View Library clicked");
  };

  return (
    <div>
      <NavBar />

      {/* Toggle Sidebar */}
      <button onClick={switchToggleSideBar}>
        Toggle
      </button>

      {/* Front Page Details */}
      <div className="flex flex-row justify-evenly">
        <div className="max-w-[40%]">
          <h1 className="font-bold">Welcome back, Alex!</h1>

          <p>You have listened to 48 hours of music this week.</p>
        </div>

        <div>
          <button
            onClick={handleAddAlbum}
            className="rounded-lg border border-gray-300 px-4 py-2 text-xs text-white hover:bg-white hover:text-black"
          >
            Add Album
          </button>
        </div>

        <div>
          <button
            onClick={handleViewLibrary}
            className="rounded-lg bg-orange-500 px-4 py-4 text-xs text-white"
          >
            View Library
          </button>
        </div>
      </div>

      {/* Sidebar */}
      {toggleOn && (
        <div className="space-y-4">
          <p>MELODIA</p>

          <div className="flex flex-col space-y-2 text-xs text-white">
            <div className="hover:bg-orange-600 focus:bg-blue-400">
              Dashboard
            </div>

            <div>Albums</div>
            <div>Artists</div>
            <div>Profile</div>
            <div>Settings</div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default MyLibraryPage;