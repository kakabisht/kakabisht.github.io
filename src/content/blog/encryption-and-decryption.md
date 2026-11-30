---
title: "Encryption and Decryption"
description: "We have used Java Language , as it already has Inbuilt Encryption & Decryption methods , we also have used File handling part so as to make easy for file transfer . Problem Statement : If you search Data breach on google , the chances…"
date: "2020-04-10T04:52:59.000Z"
updated: "2020-05-26T12:34:42.000Z"
categories: ["General","Tech trends","java"]
tags: ["AES","AFFINE","BLOWFISH","CAESAR","DES","VIGENERE","decryption","encryption","java","security"]
image: "/blogs/encryption-and-decryption/encydecy.webp"
imageAlt: ""
originalUrl: "https://programmerprodigy.code.blog/2020/04/10/encryption-and-decryption/"
---

![](/blogs/encryption-and-decryption/image-bbf720a8.webp)

We have used Java Language , as it already has Inbuilt Encryption & Decryption methods , we also have used File handling part so as to make easy for file transfer .

#### Problem Statement :

If you search Data breach on google , the chances that you will get a lot of recent news about data breach happening in a lot of companies ,

![](/blogs/encryption-and-decryption/image-2.webp)

_Just an example , All the news depict the data breach_

Now our problem statement was how can we reduce this data breach . So we tried to transmit Encrypted files instead of normal text file , as if the file is intercepted then the intercepting party won’t understand the Encrypted file until they have the key/key’s . This way the text inside the Encrypted will stay safe from other parties , now if the intercepting party tries to decrypt the code forcefully with the key , then it’s gonna cost them a lot of computational power which further means more electricity and other resources .

Now there are two fall backs in this problem statement , 1. The sender party needs to have their own way of transferring Encrypted file to the receiving party . 2.The key should only be know to the sender and receiving party .

![](/blogs/encryption-and-decryption/bfafa-iu.webp)

#### Explaining Encryption & Decryption:

[![](/blogs/encryption-and-decryption/encryption-example.svg)](https://www.cloudflare.com/learning/ssl/what-is-encryption/)

**Encryption**, the process of encoding information in such a way that only the person (or computer) with the **key** can decode it and see the original information. Computer encryption is based on the science of [**cryptography**](https://science.howstuffworks.com/science-vs-myth/everyday-myths/quantum-cryptology.htm)(link to read more about it ), encrypting data was first done by Greeks , to protect information .

**Decryption** ,the process of taking encoded or encrypted text or other data and converting it back into text using the **key** , so that you or the computer can read and understand.

**Key** , a piece of information used in combination with an algorithm (a ‘cipher’) to transform plaintext into ciphertext (encryption) and vice versa (decryption).

![](/blogs/encryption-and-decryption/image-cc107813.webp)

_How it works_

**Now there is a difference in Encryption and Cipher , Encryption involves using crypto methods to encrypt data whereas Cipher is an algorithm**.

#### Explaining 3 Most common Ciphers , i have used in this project :

**1.Caesar Cipher :**

![](/blogs/encryption-and-decryption/image-5e85757f.webp)

Also know as Shift Cipher , it is one of the oldest cipher’s being used .Concept of this cipher is based on the int key , all the characters are incremented by key value .

Encryption of cipher is based this formula , followed by code to implement the cipher.

_[Image no longer available]_

```
 public static void encrypt(String text, int key) 
//text is the String to encrypt & key is keyword 
    { 
        StringBuffer result= new StringBuffer(); 
  
        for (int i=0; i<text.length(); i++) 
        { 
             //Case for Uppercase alphabets 
            if (Character.isUpperCase(text.charAt(i))) 
            { 
                char ch = (char)(((int)text.charAt(i) + 
                                  key - 65) % 26 + 65); 
                result.append(ch); 
            } 
            //Case for Lowercase alphabets
            else
            { 
                char ch = (char)(((int)text.charAt(i) + 
                                  key - 97) % 26 + 97); 
                result.append(ch); 
            } 
        } 
        System.out.println("Encrypted Message = " + result);

    } 
```

Decryption of cipher is based this formula , followed by code to implement the decipher .

_[Image no longer available]_

```
 public static void decrypt(String message, int key) 
    {
        char ch;
        String decryptedMessage="";
		for(int i = 0; i < message.length(); ++i){
			ch = message.charAt(i);
			//for Lower case aplhabets
			if(ch >= 'a' && ch <= 'z'){
	            ch = (char)(ch - key);
	            
	            if(ch < 'a'){
	                ch = (char)(ch + 'z' - 'a' + 1);
	            }
	            
	            decryptedMessage += ch;
            }
            //for Upper alphabets 
	        else if(ch >= 'A' && ch <= 'Z'){
	            ch = (char)(ch - key);
	            
	            if(ch < 'A'){
	                ch = (char)(ch + 'Z' - 'A' + 1);
	            }
	            
	            decryptedMessage += ch;
	        }
	        else {
	        	decryptedMessage += ch;
	        }
		}
		
		System.out.println("Decrypted Message = " + decryptedMessage);
	}
```

2.Vigenère cipher:

It is based entirely on Vigenère square ,the cipher as well decipher .Here the key is a String , which make it more difficult to decrypt ,

![](/blogs/encryption-and-decryption/image-5c130a74.webp)

Assume the following terminology

1.  Ci – i-th character of the ciphertext
2.  Ti – i-th character of the open text
3.  Ki – i-th character of the key phrase (if the key phrase is shorter than the open text, which is usual, than the key phrase is repeated to math the length of the open text)
4.  m – length of the alphabet

For ciphering , we use this formula , to encrypt the open text, we have to sum together the first letters of the open text and key phrase, the second letters, third and so on. To encrypt the n-th letter of the open text (assume “L“) using the Vigenère square, we find the letter on the horizontal axis of the table and we find n-th letter of the key phase on the vertical axis (assume “T“). Followed by code to implement it ,

_[Image no longer available: C\_{i} \\\\equiv T\_{i} + K\_{i} \\\\pmod {m}]_

```
public class VigenereCipher {
    /**
     * Encrypt using Vigenere cipher
     * @param s open text
     * @param key key phrase (only capital letters)
     * @return ciphertext (only capital letters)
     */
    public static String encipher(String s, String key){
        StringBuilder builder = new StringBuilder();
        for(int i = 0; i < s.length(); i ++){
            if(s.charAt(i) < 65 || s.charAt(i) > 90){ //ASCII character (capital letter)
                throw new IllegalArgumentException("" +
                        "Open text must contain only capital letters");
            }
            //add shift modularly
            char encyphered = s.charAt(i) + getShift(key, i) > 90 ? (char)((s.charAt(i) + getShift(key, i)) - 26) : (char)(s.charAt(i) + getShift(key, i));
            builder.append(encyphered);
        }
        return builder.toString();
    }
```

For deciphering , we use this formula , works the other way around. We find in the row corresponding to the n-th letter of the key phrase (“T”) a cell in which the n-th letter of the ciphertext (“E”) resides. Its column is denoted by the n-th letter of the open text (“L“). Followed by code to implement it ,

_[Image no longer available: T\_{i} \\\\equiv C\_{i} - K\_{i} \\\\pmod {m}]_

```
public static String decipher(String s, String key){
        StringBuilder builder = new StringBuilder();
        for(int i = 0; i < s.length(); i ++){
            if(s.charAt(i) < 65 || s.charAt(i) > 90){ //ASCII character (capital letter)
                throw new IllegalArgumentException("" +
                        "Ciphertext must contain only capital letters");
            }
            //subtract shift modularly
            char decyphered = s.charAt(i) - getShift(key, i) < 65 ? (char)((s.charAt(i) - getShift(key, i)) + 26) : (char)(s.charAt(i) - getShift(key, i));
            builder.append(decyphered);
        }
        return builder.toString();
    }
    /**
     * Get shift
     * @param key key phrase
     * @param i position in the text
     * @return shift
     */
    private static int getShift(String key, int i) {
            if(key.charAt(i % key.length()) < 65 || key.charAt(i % key.length()) > 90){
                throw new IllegalArgumentException("" +
                        "Key phrase must contain only capital letters");
            }
        return ((int)key.charAt(i % key.length())) - 65;
    }
    
```

3.Affine cipher :

![](/blogs/encryption-and-decryption/image-0c7b6ddf.webp)

Assume the following terminology :

1.  Ci – i-th character of the ciphertext
2.  Ti – i-th character of the plaintext
3.  a – parameter a, gcd(a,m) = 1
4.  b – parameter b
5.  m – modulus (we usually choose a prime number, because then we can be sure, that gcd(a, m) = The prime modulus also maximizes the number of potential transformations
6.  a\-1 – multiplicative inverse of a in Zm

Encryption of Affine Cipher algorithm , followed by code

_[Image no longer available: C\_{i} = a \\\\cdot T\_{i} + b \\\\pmod{m}]_

```
static String encrypt(String input , int firstKey, int secondKey) {
        StringBuilder builder = new StringBuilder();
        for (int in = 0; in < input.length(); in++) {
            char character = input.charAt(in);
            if (Character.isLetter(character)) {
                character = (char) ((firstKey * (character - 'a') + secondKey) % module + 'a');
            }
            builder.append(character);
        }
        return builder.toString();
    }
```

Decryption of Affine Cipher algorithm , followed by code

_[Image no longer available: T\_{i} = (C\_{i} \\\\; - \\\\; b) \\\\cdot a^{-1} \\\\pmod{m}]_

```
static String decrypt(String input ,int firstKey, int secondKey) {
        StringBuilder builder = new StringBuilder();
        // compute firstKey^-1 aka "modular inverse"
        BigInteger inverse = BigInteger.valueOf(firstKey).modInverse(BigInteger.valueOf(module));
        // perform actual decryption
        for (int in = 0; in < input.length(); in++) {
            char character = input.charAt(in);
            if (Character.isLetter(character)) {
                int decoded = inverse.intValue() * (character - 'a' - secondKey + module);
                character = (char) (decoded % module + 'a');
            }
            builder.append(character);
        }
        return builder.toString();
    }
```

4\. AES Encryption & Decryption :

It comprises of a series of linked operations, some of which involve replacing inputs by specific outputs (substitutions) and others involve shuffling bits around (permutations).

![](/blogs/encryption-and-decryption/image-ac5e8b7a.webp)

Encryption : It is divided into 7 abstract parts , there is a lot of math going under the hood which we will no the considering .

1.  Data is divided into blocks : You String is separated into blocks , each block is of 128 bits/8 bytes ,it separates the data into a four-by-four column of sixteen bytes.
2.  key expansion : initial key is used to come up with a series of other keys for each round of the encryption process , using [Rijndael’s key schedule](http://www.samiam.org/key-schedule.html), which is essentially a simple and fast way to produce new key ciphers.
3.  Add round key : our initial key is added to the block of our message , using [XOR cipher](https://www.cprogramming.com/tutorial/xor.html), which is an additive encryption algorithm. All the transaction are done in binary.
4.  Substitute bytes : each byte is substituted according to a predetermined table ,table can be accessed by the algorithm .
5.  Shift rows & Mix Columns: This seems random ,but each column has a mathematical equation applied.
6.  Add round key :we take our result and add the first round key
7.  Further Complicated stuff :

Encryption Procedure :

1.  **_Key expansion_**
2.  **_Add round key_**
3.  **_Byte substitution_**
4.  **_Shift rows_**
5.  **_Mix columns_**
6.  **_Add round key     : _x 9, 11 or 13 times, depending on whether the key is 128, 192 or 256-bit__**    
7.  **_Byte substitution_ _Shift rows_ _Add round key_**

```
 public static String encrypt(String strToEncrypt, String secret) 
    {
        try
        {
            setKey(secret);
            Cipher cipher = Cipher.getInstance("AES/ECB/PKCS5Padding");
            cipher.init(Cipher.ENCRYPT_MODE, secretKey);
            return Base64.getEncoder().encodeToString(cipher.doFinal(strToEncrypt.getBytes("UTF-8")));
        } 
        catch (Exception e) 
        {
            System.out.println("Error while encrypting: " + e.toString());
        }
        return null;
    }
 
```

![](/blogs/encryption-and-decryption/image-faf3ab84.webp)

Decryption Procedure:

1.  **_Inverse add round key_**
2.  **_Inverse shift rows_**
3.  **_Inverse byte substitution_**
4.  **_Inverse add round key_**
5.  **_Inverse mix columns_**
6.  **_Inverse shift rows_**
7.  **_Inverse byte substitution_   : _x 9, 11 or 13 times, depending on whether the key is 128,192 or 256-bit_**
8.   **_Inverse add round key_**

```
 public static String decrypt(String strToDecrypt, String secret) 
    {
        try
        {
            setKey(secret);
            Cipher cipher = Cipher.getInstance("AES/ECB/PKCS5PADDING");
            cipher.init(Cipher.DECRYPT_MODE, secretKey);
            return new String(cipher.doFinal(Base64.getDecoder().decode(strToDecrypt)));
        } 
        catch (Exception e) 
        {
            System.out.println("Error while decrypting: " + e.toString());
        }
        return null;
    }
```

![Image Encryption Using AES Algorithm](/blogs/encryption-and-decryption/image-3dfbf2fb.webp)

For more information , open this link : [https://www.comparitech.com/blog/information-security/what-is-aes-encryption/](https://www.comparitech.com/blog/information-security/what-is-aes-encryption/)

5.Blogfish Encryption & Decryption:

Blowfish is a 16-round Feistel cipher. It’s block size is 64-bit and key sizes range from 32 to 448 bit.Encryption with Blowfish has two main parts : 16 iterations of round method and output operation . Best thing about it is , **open source algorithm** .

![](/blogs/encryption-and-decryption/image-95d43c9a.webp)

1.  So understand first that our key is made into 18 sub keys,this is know as key expansion.They are called p arrays
2.  Original boxes are made up of original key
3.  Value stored in pi array += XOR (i th 32 bits of key )

It is based of Feistel cipher , it means it divides the string into 2 parts , Left & Right , This process is done 18 time’s , as seen below :

![](/blogs/encryption-and-decryption/image-0b19fbe2.gif)

Now the question here is , what is F . F is Block S block , which takes in 8 bit and returns 32 bits , as shown below :

![](/blogs/encryption-and-decryption/13cb2-iu.webp)

Our Code snippet for is

```
public static void Blowfish_Cipher(File inputFile, File outputFile,String key)throws Exception {
        try {
    
            BlowfishdoCrypto(Cipher.ENCRYPT_MODE, inputFile, outputFile,key);
            System.out.println("Blowfish Cipher applied Succesfully");    
        } 
        catch (Exception e) {
            System.out.println("\n Error at reading file from original file in Blowfish Cipher");
            e.printStackTrace();
        }
    }

public static void Blowfish_Decipher(File inputFile, File outputFile,String key) throws Exception {
        try {
    
            BlowfishdoCrypto(Cipher.DECRYPT_MODE, inputFile, outputFile,key);
	    	System.out.println("Blowfish Decipher applied Succesfully");

        } catch (Exception e) {
            System.out.println("\n Error at reading file from encrypted file in Blowfish Decipher");
            e.printStackTrace();

        }
    }
```

So to sum up Blowfish , we can use this image

_[Image no longer available]_

**For further information , you can check**

1.  **[https://web.archive.org/web/20200813141713/https://www.commonlounge.com/discussion/d95616beecc148daaa23f35178691c35](https://web.archive.org/web/20200813141713/https://www.commonlounge.com/discussion/d95616beecc148daaa23f35178691c35)**
2.  [https://www.youtube.com/watch?v=HiKuC96b5cw](https://www.youtube.com/watch?v=HiKuC96b5cw)
3.  [https://www.youtube.com/watch?v=QYPqWGOMKdg](https://www.youtube.com/watch?v=QYPqWGOMKdg)

6\. DES Encryption & Decryption

Although its short key length of 56 bits makes it too insecure for modern applications, it has been highly influential in the advancement of [cryptography](https://en.wikipedia.org/wiki/Cryptography).The value permuted by changing the location of bits ,

![](/blogs/encryption-and-decryption/image-bb606962.webp)

Out of 64 bit input but after applying permuted choice the 56 bits are left , which are then applied to Left Circular Operation then produces 48 bits ,procedure is continued for 16 rounds

_[Image no longer available]_

Perform 32 bit Swap of right and left , then apply inverse Initial permutation . At S block 48 bits are converted into 32 bits for permutation , Li becomes Ri-1 & Ri becomes Li-1,

_[Image no longer available]_

Expansion table :32 bits converted into 48 bits , 32 bits are divided into blocks and each block contain 4 bits , block size becomes 6 bits .

It happens as shown below

_[Image no longer available]_

S box : 32 bits , 8 boxes names as Si boxes , each S block contains 16 columns. It is primarily used to store row and column numbers, in bits format for the algorithm.

1.DES Encryption:

1.  Create a key
2.  Create an instance
3.  Convert text into Byte \[\] array
4.  Encrypt it

```
 public static void DES_Encrypt(String key, InputStream is, OutputStream os) throws Throwable {
        try {
            
            encryptOrDecrypt(key, Cipher.ENCRYPT_MODE, is, os);
            System.out.println("DES Encryption Done");
        } catch (Exception e) {
            System.out.println("Error at Reading original.txt");
        }
    }
```

2.DES Decryption

1.  Create a key
2.  Create an instance
3.  Convert text into Byte \[\] array
4.  Decrypt it

```
 public static void DES_Decrypt(String key, InputStream is, OutputStream os) throws Throwable {
        try {
            encryptOrDecrypt(key, Cipher.DECRYPT_MODE, is, os);
            System.out.println("DES Decryption Done");
        } catch (Exception e) {
            System.out.println("Error at Reading encrypted.txt");

        }
        
    }
```

For encryption depth :

1.  [https://www.youtube.com/watch?v=ZQ-VlHCJ-0c](https://www.youtube.com/watch?v=ZQ-VlHCJ-0c)
2.  [https://www.youtube.com/watch?v=Y61qn\_SQl40](https://www.youtube.com/watch?v=Y61qn_SQl40)

Resources Used:

1.  [https://www.geeksforgeeks.org/blowfish-algorithm-with-examples/](https://www.geeksforgeeks.org/blowfish-algorithm-with-examples/)
2.  [https://medium.com/codeclan/what-are-encryption-keys-and-how-do-they-work-cc48c3053bd6](https://medium.com/codeclan/what-are-encryption-keys-and-how-do-they-work-cc48c3053bd6)
3.  /[https://www.comparitech.com/blog/information-security/what-is-aes-encryption/](https://www.comparitech.com/blog/information-security/what-is-aes-encryption/)
4.  [https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.aes?view=netframework-4.8](https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.aes?view=netframework-4.8)
5.  [https://www.programming-algorithms.net/](https://www.programming-algorithms.net/)
6.  [https://learn.microsoft.com/en-us/dotnet/standard/security/generating-keys-for-encryption-and-decryption](https://learn.microsoft.com/en-us/dotnet/standard/security/generating-keys-for-encryption-and-decryption)
7.  [https://learn.microsoft.com/en-us/dotnet/standard/security/decrypting-data](https://learn.microsoft.com/en-us/dotnet/standard/security/decrypting-data)
8.  [https://mkyong.com/java/jce-encryption-data-encryption-standard-des-tutorial/](https://mkyong.com/java/jce-encryption-data-encryption-standard-des-tutorial/)

Github Code :[https://github.com/kakabisht/Encrytion-Decryption](https://github.com/kakabisht/Encrytion-Decryption)
