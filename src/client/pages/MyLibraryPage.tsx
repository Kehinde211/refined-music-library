import React from "react";
import NavBar from "../components/layout/NavBar";
import { Footer } from "../components/layout/Footer";

const MyLibraryPage = () => {
  const [toggleOn, setToggleOn] = React.useState(false);
  const [allAbums, setAllAlbums] = React.useState<String[]>([])
  const [loading, setLoading] = React.useState<boolean>(false)

  const switchToggleSideBar = () => {
    setToggleOn((prev) => !prev);
  };

  const handleAddAlbum = async () => {
    try {
      const response = await fetch("/api/albums");

      if (!response.ok) {
        throw new Error("Failed to fetch albums");
      }

      const otherAlbums = (await response.json()) as Array<{ name: string }>;

      for (let i = 0; i < otherAlbums.length; i++) {
        if (otherAlbums[i]) {
          console.log(otherAlbums[i]);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleViewLibrary = async () => {
    try {
      const response = await fetch("/api/albums")

      if(!response.ok) {
        console.log("Failed to fetch albums successfully")
      }

      const albums = await response.json();
      setAllAlbums(albums)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(true)
    }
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