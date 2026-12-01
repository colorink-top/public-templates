
## Preview 

![Preview](https://pages.colorink.top/templates/multiple/frames/letter-watermark/index.html?joppPageVersion=1&joppPreview=true)


## Generated PDF Preview

https://en.wikipedia.org/wiki/Large_language_model

PDF without a template ([before](./assets/before.pdf))
PDF with a template ([after](./assets/after.pdf))


## Supported Variables

### Basic & Page Information
* **`title`**: The title of the webpage.
* **`url`**: The full URL of the webpage.
* **`origin`**: The origin portion of the webpage URL (protocol, hostname, and port).
* **`hostname`**: The domain name (hostname) of the webpage URL.
* **`sitePage`**: The current page number.
* **`sitePages`**: The total number of pages in the document.

### Date & Time
* **`date`**: The local date.
* **`isoDate`**: The date in ISO format.
* **`datetime`**: The local date and time.
* **`isoDatetime`**: The date and time in ISO format.

### Heading & Section Extraction
* **`head1` ~ `head6` (Strict Tag Mapping)**: Extracts headings strictly matching the actual HTML tags (`<h1>` through `<h6>`) in the content. If an intermediate heading level is skipped (e.g., jumping directly from `<h1>` to `<h4>`), the missing variables (`head2`, `head3`) will remain empty.
* **`section1` ~ `section6` (Smart Hierarchy Remapping)**: **Dynamically shifts and maps** headings based on the actual hierarchy levels present in the content, automatically eliminating skipped-level gaps.
  * **Example**: If a webpage only uses `<h1>`, `<h4>`, and `<h5>`, they are normalized and mapped to `section1` (`<h1>`), `section2` (`<h4>`), and `section3` (`<h5>`).
  * **Recommendation**: Using the `section` series is recommended for webpages with inconsistent or non-standard heading structures.

