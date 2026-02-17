const Imagekit = require('@imagekit/nodejs')

const imagekit = new Imagekit({
    privateKey:'private_JPQH6Cl5rMHd7/21GxApYAcNy8U='
})


async function uploadFile(buffer) {

    console.log(buffer);

    const result = await imagekit.files.upload({
        file: buffer.toString('base64'),
        fileName: 'image.jpg'   
    })
    return result;
}

module.exports = uploadFile