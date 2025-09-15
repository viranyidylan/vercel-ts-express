import express from 'express';
const app = express();
const port = 3000;

app.get('/', (req, res) => {
	res.json({ message: 'Szia! Czesc! Hallo! From Express via Vercel!' });
});

app.listen(port, () => {
	console.log(`Example running on port ${port}`);
});

//export default app;
