document.querySelectorAll('svg path[data-region]').forEach(path => {
    path.addEventListener('click', (event) => {
        const targetPath = event.target;
        // Access the data attribute value using dataset.region
        const regionId = targetPath.dataset.region;
        alert(`You clicked on region with ID: ${regionId}`);

        // Toggle the visual class
        targetPath.classList.toggle('clicked');
        const isClicked = targetPath.classList.contains('clicked');

        // Send the update to the back-end
        sendStateToBackend(regionId, isClicked);
    });
});
