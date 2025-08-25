const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;


const eventHandler = async () => {
    const eventURI = BACKEND_URI+"/events/all";
    try {
        const backendResponse = await fetch(eventURI);

    if (!backendResponse.ok){
        alert("Error connecting to server");
        return [];
    }
    const data = await backendResponse.json();
    return data.data;
    } catch (error) {
        alert("Internal Server error");
        console.log(error);
        
        return [];
    }
    
}

const eventUpdateStaff = async (
  addList: { name: string; description: string; timeslot: string }[],
  delList: string[]
): Promise<boolean> => {
  const menuURI = `${BACKEND_URI}/events/update`;

  try {
    const backendResponse = await fetch(menuURI, {
      method: "PATCH",
      credentials: "include", // send JWT cookie
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ addList, delList }),
    });

    if (!backendResponse.ok) {
      const errMsg = await backendResponse.text();
      console.error("Error from server:", errMsg);
      alert("Error updating events");
      return false;
    }

    const data = await backendResponse.json();
    console.log("Update success:", data.message || data);
    return true;
  } catch (error) {
    console.error("Internal Server Error", error);
    alert("Internal Server error"+error);
    return false;
  }
};

export {eventHandler,eventUpdateStaff};