const express = require("express");

const app = express();

// mongodb+srv://engismailahmedabdeltawab512_db_user:<db_XFwSPzRqlfb7ngoc>@cluster0.bcrvilc.mongodb.net/?appName=Cluster0
const mongoose = require("mongoose");

const Article = require("./models/Artical");

mongoose
  .connect(
    "mongodb+srv://engismailahmedabdeltawab512_db_user:XFwSPzRqlfb7ngoc@cluster0.bcrvilc.mongodb.net/?appName=Cluster0",
  )
  .then(() => {
    console.log("The connection is DONE");
  })
  .catch(() => {
    console.log("ERROR with connecting DB");
  });

app.use(express.json());

// ================ ARTICLE EndPoint ====================

app.get("/", (req, res) => {
  res.send(
    "Welcom in my first backend project : please add {showArticles} in URL to Show All Articles",
  );
});

app.post("/article", async (req, res) => {
  const newArticle = new Article();
  const artTitle = req.body.articleTitle;
  const artBody = req.body.articleBody;
  const numOfLikes = req.body.numberOfLikes;

  newArticle.title = artTitle;
  newArticle.body = artBody;
  newArticle.numberOfLikes = numOfLikes;

  await newArticle.save();
  res.json(newArticle);
});

app.get("/article", async (req, res) => {
  const articles = await Article.find();
  res.json(articles);
});

app.get("/article/:articleId", async (req, res) => {
  const id = req.params.articleId;
  const article = await Article.findById(id);

  res.json(article);
});

app.delete("/article/:articleId", async (req, res) => {
  const id = req.params.articleId;
  await Article.findByIdAndDelete(id);
  res.send(`you deleted this article with this id : ${id}`);
});

app.get("/showArticles", async (req, res) => {
  const articles = await Article.find();
  res.render("articles.ejs", {
    allArticles: articles,
  });
});

const portNumber = 2004;
app.listen(portNumber, () => {
  console.log(`I am listening on port ${portNumber}`);
});
