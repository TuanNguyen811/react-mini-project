export default function PreviewCard({ data}) {
    return (
        <div className="card" style={{marginTop: 16}}>
            <h3>Preview</h3>
            <p><b>Name: </b> {data.name || "-"} </p>
            <p><b>Email: </b> {data.email || "-"} </p>
            <p><b>Role: </b> {data.role || "-"} </p>
            <p><b>Giới thiệu</b></p>
            <pre className="pre">{data.abuot || "-"}</pre>
        </div>
    );
}