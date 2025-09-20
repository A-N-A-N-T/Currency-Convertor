let base_url = "https://v6.exchangerate-api.com/v6/981a43a1a357af3b9e5e4c42/latest/INR";

async function getdata(){
    let response = await fetch(base_url);
    let result = await response.json();
    console.log(response);
    console.log(result);
    console.log(result.conversion_rates["USD"]);
}
getdata();

