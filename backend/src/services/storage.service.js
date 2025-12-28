import ImageKit from "imagekit";
//npm install imagekit


import "dotenv/config";


const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

const uploadFile = async (file, fileName) => {
    const result = await imagekit.upload({ // return url, fileId, name, size
        file:file,
        fileName:fileName
    })

    return result.url; //return the url of the uploaded file
}


export {uploadFile}


