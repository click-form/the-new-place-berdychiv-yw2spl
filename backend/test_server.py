import unittest
import server


class T(unittest.TestCase):
    def test_clean(self):
        self.assertEqual(server.clean("  hi\n ", 10), "hi")

    def test_date_past(self):
        self.assertFalse(server.date_ok("2000-01-01", "10:00"))

    def test_rate_limit(self):
        for _ in range(server.RATE_LIMIT):
            self.assertFalse(server.rate_limited("1.1.1.1"))
        self.assertTrue(server.rate_limited("1.1.1.1"))


if __name__ == "__main__":
    unittest.main()
