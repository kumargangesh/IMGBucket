const crypto = require('crypto');

const encryptFile = (FileBuffer, encryptionKey) => {

    const key = crypto.createHash('sha256').update(encryptionKey).digest(); // 32-byte key

    const iv = crypto.randomBytes(16);

    const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);

    const encryptedData = Buffer.concat([cipher.update(FileBuffer), cipher.final()]);

    return { encryptedData, iv };
}

module.exports = {encryptFile};