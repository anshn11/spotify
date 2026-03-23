const ImageKit = require('imagekit');

const imagekit = new ImageKit({
    publicKey: process.env.IMAGE_KIT_PUBLIC_KEY,
    privateKey: process.env.IMAGE_KIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGE_KIT_URL_ENDPOINT
});

async function uploadImage(file) {
    const response = await imagekit.upload({
        file: file,
        fileName: "music_" + Date.now(),
        folder: 'backend/music'
    });
    return response;
}

module.exports={
    uploadImage
}