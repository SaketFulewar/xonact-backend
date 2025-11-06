//     {
//     mediaItems: [
//       { type: "video", url: null },
//       {
//         type: "image",
//         url: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400",
//         alt: "Dance performance",
//       },
//       {
//         type: "image",
//         url: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400",
//         alt: "Stage show",
//       },
//     ],
//     profile: {
//       avatar:
//         "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
//       name: "Jerome Bell",
//       description:
//         "I'm a dancer and have achieved more than 30k follower organically.",
//       rating: 4.3,
//     },
//     metrics: [
//       { icon: Heart, value: "785", label: "" },
//       { icon: Follow, value: "877", label: "" },
//       { icon: MessageCircle, value: "185", label: "" },
//     ],
//   }

// import Apify client
const { ApifyClient } = require('apify-client')
// Client initialization with the API token
const client = new ApifyClient({
    token: `${process.env.INSTA_SCRAPPER_API}`,
});

class Creator {
    constructor(
        [
            profilePic,
            firstName,
            lastName,
            description,
            rating
        ],
        [
            type,
            url
        ],
        [
            likes,
            follower,
            comments
        ]
    ) {
        this.profilePic = profilePic
        this.firstName = firstName
        this.lastName = lastName
        this.description = description
        this.rating = rating
    }
}


const instagramScrapper = async (idName) => {
    const creatorsDataSet = []
    // Prepare Actor input
    const input = {
        "directUrls": [
            `https://www.instagram.com/${idName}/`
        ],
        "resultsType": "details",
        "resultsLimit": 1,
        "searchType": "user",
        "searchLimit": 1,
        "addParentData": false 
    };
    // Run the Actor and wait for it to finish
    const run = await client.actor("shu8hvrXbJbY3Eb9W").call(input);

    // Fetch and print Actor results from the run's dataset (if any)
    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    items.forEach((item) => {
        console.log(item)
        creatorsDataSet.push(item)
    });

    // return creatorsDataSet
}

module.exports = {
    Creator,
    instagramScrapper
}