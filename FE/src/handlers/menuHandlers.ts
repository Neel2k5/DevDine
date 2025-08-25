const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;


const menuHandler = async () => {
    const menuURI = BACKEND_URI+"/menu/all";
    try {
        const backendResponse = await fetch(menuURI);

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
const menuHandlerStaff = async (): Promise<any[]> => {
  const menuURI = `${BACKEND_URI}/menu/allDev`;

  try {
    const backendResponse = await fetch(menuURI, {
      method: "GET",
      credentials: "include", 
    });

    if (!backendResponse.ok) {
      alert("Error connecting to server");
      return [];
    }

    const data: { data: any[] } = await backendResponse.json();
    return data.data;
  } catch (error) {
    alert("Internal Server error");
    console.error(error);
    return [];
  }
};

const menuUpdateStaff = async (
  addList: { name: string; description: string; price: number }[],
  delList: string[]
): Promise<boolean> => {
  const menuURI = `${BACKEND_URI}/menu/update`;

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
      alert("Error updating menu");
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

export {menuHandler,menuHandlerStaff,menuUpdateStaff};