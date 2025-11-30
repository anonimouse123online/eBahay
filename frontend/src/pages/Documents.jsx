import "./Documents.css";

export default function Documents() {
  return (
    <div className="documents-container">
      <h1 className="documents-title">Document Processing</h1>
      <p className="documents-text">
        Request your barangay documents such as:
      </p>

      <ul className="documents-list">
        <li>
          Barangay Clearance 
          <a href="/documents/barangay-clearance.pdf" download className="download-btn">
            Download
          </a>
        </li>
        <li>
          Certificate of Indigency
          <a href="/documents/certificate-of-indigency.pdf" download className="download-btn">
            Download
          </a>
        </li>
        <li>
          Certificate of Residency
          <a href="/documents/certificate-of-residency.pdf" download className="download-btn">
            Download
          </a>
        </li>
        <li>
          Business Permit Support
          <a href="/documents/business-permit-support.pdf" download className="download-btn">
            Download
          </a>
        </li>
      </ul>

      <p className="documents-note">
        All document communications will be handled via email.
      </p>
    </div>
  );
}
