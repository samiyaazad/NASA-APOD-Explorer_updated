const API_KEY = "3p7bmb9KW0ObWpsVT0YUFZogJ2EAgXd5CK7UG8X3";

let isLoading = false;

document.getElementById("loadBtn").addEventListener("click", () => getSpace());
document.getElementById("todayBtn").addEventListener("click", () => {
    document.getElementById("datePicker").value = "";
    getSpace ();
});

document.getElementById("randomBtn").addEventListener("click",() => {
    document.getElementById("datePicker").value = "";
    getSpace(true);
});

getSpace();

async function getSpace(isRandom = false) {
    if (isLoading) return;

    const status = document.getElementById("status");
    const button = document.getElementById("loadBtn");
    const loader = document.getElementById("loader");

    try {
        isLoading = true;
        button.disabled = true;
        loader.classList.remove("hidden");
        status.innerText = "";

        const selectedDate = document.getElementById("datePicker").value;
        const today = new Date().toISOString().split("T")[0];

        if (selectedDate && selectedDate > today) {
            throw new Error("Future dates are not available");
        }

        let url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;

        if(isRandom) {
            url += "&count=1";
        } else if (selectedDate) {
            url += `&date=${selectedDate}`;
        }

        const cachekey = `apod-${isRandom ? "random" : selectedDate || "today"}`;
        const cachedData = localStorage.getItem(cachekey);

        let data;

        if (cachedData) {
            data = JSON.parse(cachedData);
        } else {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Network error occurred.");
            }

            data = await response.json();
            localStorage.setItem(cachekey, JSON.stringify(data));
        } 

        renderData(isRandom ? data[0] : data);

    } catch(error) {
        status.innerText = error.message;
    } finally {
        isLoading = false;
        button.disabled = false;
        loader.classList.add("hidden");
    }

}

function renderData(data) {
    const title = document.getElementById("title");
    const date = document.getElementById("date");
    const explanation = document.getElementById("explanation");
    const container = document.getElementById("mediaContainer");

    container.innerHTML = "";

    title.innerText = data.title ;
    date.innerText = "Date: " + data.date;
    explanation.innerText = data.explanation;

    if (data.media_type === "image") {

        const img = document.createElement("img");
        img.src = data.url;
        img.classList.add("fade-in");
        container.appendChild(img);

        if (data.hdurl) {
            const downloadBtn = document.createElement("a");
            downloadBtn.href = data.hdurl;
            downloadBtn.innerText = "Download HD";
            downloadBtn.target = "_blank";
            downloadBtn.classList.add("download-btn");
            container.appendChild(downloadBtn);
        }
 
    } else if (data.media_type === "video")  {
        const iframe = document.createElement("iframe");
        iframe.src = data.url;
        iframe.width = "100%";
        iframe.height = "500px";
        iframe.frameBorder = "0";
        iframe.allowFullscreen = true;
        container.appendChild(iframe);
    }

}
