/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const cors = require("cors");
const corsHandler = cors({ origin: true }); // allow all origins while you develop

const { FieldValue } = require("firebase-admin/firestore");

const { setGlobalOptions } = require("firebase-functions");
const { onRequest } = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");
const admin = require("firebase-admin");

admin.initializeApp();

// For cost control, you can set the maximum number of containers that can be
// running at the same time. This helps mitigate the impact of unexpected
// traffic spikes by instead downgrading performance. This limit is a
// per-function limit. You can override the limit for each function using the
// `maxInstances` option in the function's options, e.g.
// `onRequest({ maxInstances: 5 }, (req, res) => { ... })`.
// NOTE: setGlobalOptions does not apply to functions using the v1 API. V1
// functions should each use functions.runWith({ maxInstances: 10 }) instead.
// In the v1 API, each function can only serve one request per container, so
// this will be the maximum concurrent request count.
setGlobalOptions({ maxInstances: 10 });

// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

exports.helloWorld = onRequest((request, response) => {
  corsHandler(request, response,()=>{ 
    logger.info("Hello logs!", { structuredData: true });
    response.send("Hello from Firebase!");
  });
});

exports.createPost = onRequest(async (request, response) => {
  corsHandler(request, response,async ()=>{


    const { caption, imageUrl } = request.body || {};

    // Guard: reject bad input so Firestore doesn’t get undefined.
    if (!caption || !imageUrl) {
      response.status(400).json({ error: "caption and imageUrl are required" });
      return; // stop here
    }

    const result = await admin.firestore().collection("posts").add({
      caption,
      imageUrl,
      likes: 0,       // Add this
      comments: [],
      timestamp: FieldValue.serverTimestamp(),
    });

    response.status(201).json({ message: "Post created!", id: result.id });
  });
});

// get all posts from the firestore
exports.getPosts = onRequest(async (request, response) => {
  corsHandler(request, response, async () => {
    try {
      const snapshot = await admin
        .firestore()
        .collection("posts")
        .orderBy("timestamp", "desc")
        .get();
      const posts = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      response.status(200).json(posts);
    } catch (error) {
      response.status(500).json({ error: error.message });
    }
  });
});

// Update likes for a post
exports.updateLikes = onRequest(async (request, response) => {
  corsHandler(request, response, async () => {
    const { postId } = request.body;
    if (!postId) {
      response.status(400).send("Missing postId");
      return;
    }
    try {
      const postRef = admin.firestore().collection("posts").doc(postId);
     await postRef.update({
  likes: FieldValue.increment(1), // Use imported FieldValue
});
      response.status(200).send("Like updated");
    } catch (error) {
      response.status(500).send(error.message);
    }
  });
});
// Add a comment to a post
exports.addComment = onRequest(async (request, response) => {
  corsHandler(request, response, async () => {
    const { postId, comment } = request.body;
    if (!postId || !comment) {
      response.status(400).send("Missing postId or comment");
      return;
    }
    try {
      const postRef = admin.firestore().collection("posts").doc(postId);
    await postRef.update({
  comments: FieldValue.arrayUnion(comment), // Use imported FieldValue
});
      response.status(200).send("Comment added");
    } catch (error) {
      response.status(500).send(error.message);
    }
  });
});