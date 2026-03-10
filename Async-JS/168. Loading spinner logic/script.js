// A mock function simulating an API request
async function fetchData() {
    return new Promise((resolve) => setTimeout(() => resolve("Data loaded!"), 2000));
}

btn.addEventListener('click', async () => {
    const loader = document.querySelector('.loader');
    
    // Show loader
    loader.style.display = 'block';
    btn.disabled = true;

    try {
        const data = await fetchData();
        console.log(data);
    } catch (err) {
        console.error("Something went wrong:", err);
        // Maybe show an error message to the user here
    } finally {
        // This runs whether the fetch worked or failed
        loader.style.display = 'none';
        btn.disabled = false;
    }
});