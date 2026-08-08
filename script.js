const modal = document.getElementById("videoModal");
const videoTitle = document.getElementById("videoTitle");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const videoGrid = document.getElementById("videoGrid");


// ==========================
// OPEN VIDEO
// ==========================

function openVideo(title) {

    videoTitle.textContent = title;

    const videoPlayer =
        document.getElementById("videoPlayer");

    const videoSource =
        document.getElementById("videoSource");

    // Temporary video for testing
    videoSource.src =
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

    videoPlayer.load();

    modal.style.display = "block";

    document.body.style.overflow = "hidden";

    videoPlayer.play().catch(() => {});
}

    videoTitle.textContent = title;

    modal.style.display = "block";

    document.body.style.overflow = "hidden";
}


// ==========================
// CLOSE VIDEO
// ==========================

function closeVideo() {

    modal.style.display = "none";

    document.body.style.overflow = "auto";
}


// Close when tapping outside player

modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        closeVideo();
    }

});


// ==========================
// SEARCH
// ==========================

function searchVideos() {

    const query =
        searchInput.value
        .toLowerCase()
        .trim();

    const cards =
        document.querySelectorAll(".videoCard");

    cards.forEach(card => {

        const title =
            card.querySelector("h3")
            .textContent
            .toLowerCase();

        if (
            query === "" ||
            title.includes(query)
        ) {

            card.style.display = "";

        } else {

            card.style.display = "none";
        }

    });

}


searchBtn.addEventListener(
    "click",
    searchVideos
);


searchInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {
            searchVideos();
        }

    }
);


// ==========================
// CATEGORY BUTTONS
// ==========================

const categoryButtons =
    document.querySelectorAll(
        ".categories button"
    );


categoryButtons.forEach(button => {

    button.addEventListener(
        "click",
        function() {

            categoryButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            if (
                this.textContent
                .toLowerCase()
                .includes("home")
            ) {

                document
                    .querySelectorAll(".videoCard")
                    .forEach(card => {
                        card.style.display = "";
                    });

                return;
            }

            if (
                this.textContent
                .toLowerCase()
                .includes("hot")
            ) {

                document
                    .querySelectorAll(".videoCard")
                    .forEach(card => {
                        card.style.display = "";
                    });

                return;
            }

            if (
                this.textContent
                .toLowerCase()
                .includes("vip")
            ) {

                alert(
                    "VIP videos will be available here."
                );

                return;
            }

            if (
                this.textContent
                .toLowerCase()
                .includes("download")
            ) {

                alert(
                    "Your downloaded videos will appear here."
                );

            }

        }
    );

});


// ==========================
// MENU
// ==========================

document
    .getElementById("menuBtn")
    .addEventListener(
        "click",
        function() {

            alert(
                "GZone Menu\n\n" +
                "Home\n" +
                "Hot\n" +
                "VIP\n" +
                "Downloads"
            );

        }
    );
