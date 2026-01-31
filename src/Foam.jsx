import { useState } from "react";

function Foam({onSubmitSuccess}) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Name:", name);
        console.log("E-mail:", email)
        if (name === "" || email === "") {
            alert('all fields are mandatory');
            return false;
        } else {
            alert('foam is submited successfully');
        }

        onSubmitSuccess();

        setName("");
        setEmail("");
    }

    return (
        <div className="foam">
            <form onSubmit={handleSubmit}>
                <h2>Foam</h2>
                <div className="foam-group">
                    <label className="foam-label" htmlFor="name">Name</label>
                    <input className="foam-input" type="text" onChange={(e) => setName(e.target.value)} value={name} />
                </div>
                <br />
                <div className="foam-group">
                    <label className="foam-label" htmlFor="email">E-mail</label>
                    <input className="foam-input" type="text" onChange={(e) => setEmail(e.target.value)} value={email} />
                </div>
                <br />

                <button className="foam-btn" type="submit">Submit</button>



            </form>
        </div>
    )

}

export default Foam;