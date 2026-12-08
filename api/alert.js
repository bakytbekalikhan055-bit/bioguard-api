export default function handler(req, res) {
  if (req.method === 'POST') {
    try {
      console.log("BIOGUARD-тан келген деректер:", req.body);
      res.status(200).json({ success: true, message: "Alert received!" });
    } catch (error) {
      res.status(500).json({ success: false, error: "Server error" });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
