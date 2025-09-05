import express, {} from 'express';
const app = express();
const PORT = 8000;
app.get('/user', (req, res) => {
    res.json({
        name: "deepanshu",
        role: "Software Developer"
    });
});
app.listen(PORT, () => {
    console.log(`Server is running on Port ${PORT}`);
});
export default app;
//# sourceMappingURL=index.js.map