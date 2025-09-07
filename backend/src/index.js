require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

const postsRouter = require('./routes/posts');
const authRouter = require('./routes/auth');

app.use(cors());
app.use(express.json());

app.get('/', (req,res)=> res.json({ok:true, msg: 'Blog API'}));

app.use('/auth', authRouter);
app.use('/posts', postsRouter);

// simple global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('Server listening on', PORT));
