import mongoose from "mongoose";

const connectDB = async () => {
    const rawUri = process.env.MONGODB_URI || '';

    // Heuristic: if the URI (after credentials@) already contains a '/' followed by non-slash chars,
    // assume it already specifies a database and use it as-is. Otherwise append the default DB name.
    const afterAt = rawUri.includes('@') ? rawUri.split('@').pop() : rawUri;
    const hasDb = /\/[^\/\?]+/.test(afterAt);

    const uri = hasDb ? rawUri : `${rawUri.replace(/\/$/, '')}/prescripto`;

    mongoose.connection.on('connected', () => console.log("Database Connected"));
    // Mongoose 8+ doesn't require url parser flags but passing safe options is fine.
    await mongoose.connect(uri, {
        // useUnifiedTopology and useNewUrlParser are default in modern mongoose, kept for clarity
        useNewUrlParser: true,
        useUnifiedTopology: true,
    });
};

export default connectDB;

// Notes:
// - If your MONGODB_URI already includes a database (e.g. mongodb+srv://user:pass@host/Doctor_Appointment_App),
//   this file will use it directly. If it does not include a DB name, it will append `/prescripto`.
// - If your DB user's password contains special characters like '@' or '/', percent-encode them (URL-encode) in the URI,
//   or use a connection string without credentials and rely on env-based configuration. Example encoding: `@` => `%40`.