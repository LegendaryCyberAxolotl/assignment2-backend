const Profile = require('../models/profileModel');

const getProfiles = (req, res) => {
    res.status(200).json(Profile.getAll());
};

const getProfile = (req, res) => {
    const profile = Profile.getByID(Number(req.params.id));
    if (!profile) {
        return res.status(404).json({error: "Profile not found"});
    }

    res.status(200).json(profile);
};

const createProfile = (req, res) => {
    const profile = Profile.create(req.body);
    res.status(201).json(profile);
};

const updateProfile = (req, res) => {
    const profile = Profile.update(Number(req.params.id), req.body);
    if (!profile) {
        return res.status(404).json({error: 'Profile not found'});
    }

    res.status(200).json(profile);
};

const deleteProfile = (req, res) => {
    const removed = Profile.remove(Number(req.params.id));
    if (!removed) {
        return res.status(404).json({error: 'Profile not found'});
    }

    res.status(200).json({message: 'Profile deleted'});
};

module.exports = {
    getProfiles,
    getProfile,
    createProfile,
    updateProfile,
    deleteProfile
};