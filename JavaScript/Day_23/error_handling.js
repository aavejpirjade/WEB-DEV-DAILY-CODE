async function loadusers() {
  let isLoading = false;

  try {
    console.log("Fetching Users !!");

    const responce = await fetch("https://jsonplaceholder.typicode.com/users");
    if(!responce.ok){
      throw new Error(`Server returned ${responce.status}: ${responce.statusText}`);
    }

    const users = await responce.json();
    console.log(`Got ${users.length} users`);
    return users;

  } catch (error){
    if(error instanceof TypeError) {
      console.error("Network error - are you offline");
    }else {
      console.log(`Error: ${error.message}`);
    }
    return[];

  }finally{
    isLoading - false;
    console.log("Done loading (spinner hidden)");
  }
  
}