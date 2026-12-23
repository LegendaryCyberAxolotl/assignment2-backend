let profiles = [
    {
        id: 1,
        name: "Gleb",
        email: "student123456@aitu.kz",
        title: "Software Engineer",
        biography: "Student at AITU"
    }
];

let nextID = 2;

const getAll = () => profiles;

const getByID = (id) => profiles.find((p) => p.id === id);

const create = ({name, email, title, biography}) => {
    const profile  = {id: nextID++, name, email, title, biography};
    profiles.push(profile);
    return profile;
};

const update = (id, {name, email, title, biography}) => {
    const profile = getByID(id);
    if (!profile) return null;
    Object.assign(profile, {name, email, title, biography});
    return profile;
};

const remove = (id) => {
    const index = profiles.findIndex((p) => p.id === id);
    if (index === -1) return false;
    profiles.splice(index, 1);
    return true;
};

module.exports = {getAll, getByID, create, update, remove}