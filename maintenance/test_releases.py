import unittest
from releases import validate

class Releases(unittest.TestCase):
    def setUp(self):
        self.item = dict(tag_name="v1.0.0",draft=False,prerelease=False,
                         published_at="2025-01-02T00:00:00Z",
                         html_url="https://github.com/x/y/releases/tag/v1.0.0")
    def test_extract(self):
        row = validate("x/y", dict(self.item, body="Untrusted text"))
        self.assertEqual(row, {"repo":"x/y","tag":"v1.0.0","day":"2025-01-02"})
    def test_reject(self):
        for changes in (dict(prerelease=True),dict(draft=True),
                        dict(tag_name="nightly"),dict(html_url="https://example.org"),
                        dict(published_at="2099-12-10T00:00:00Z")):
            with self.assertRaises(ValueError):
                validate("x/y", dict(self.item, **changes))

if __name__=="__main__":
    unittest.main()
