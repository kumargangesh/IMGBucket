const crypto = require('crypto');

const Decryption = (encryptedData, iv, encryptionKey) => {
    try {
        // Convert iv and encryptedData from object to Buffer if needed
        if (typeof iv === 'object' && iv.type === 'Buffer' && Array.isArray(iv.data)) {
            iv = Buffer.from(iv.data);
        }

        if (typeof encryptedData === 'object' && encryptedData.type === 'Buffer' && Array.isArray(encryptedData.data)) {
            encryptedData = Buffer.from(encryptedData.data);
        }

        // Ensure encryptionKey is a 32-byte Buffer using SHA-256
        const key = crypto.createHash('sha256').update(encryptionKey).digest();

        // Use createDecipheriv for decryption
        const deCipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
        const decryptedData = Buffer.concat([deCipher.update(encryptedData), deCipher.final()]);

        return decryptedData;
    } catch (error) {
        console.error('Error in Decryption:', error.message);
    }
};

module.exports = { Decryption };
