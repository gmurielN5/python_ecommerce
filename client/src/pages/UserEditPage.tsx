import { useEffect, useState, SyntheticEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';

import {
  getUserProfile,
  updateUserProfile,
} from '../store/users/usersActions';
import {
  selectUserProfile,
  selectUsersLoading,
  selectUsersError,
  UserProfileType,
} from '../store/users/usersSlice';

import {
  Button,
  Container,
  Grid,
  TextField,
  Typography,
  FormControl,
  FormControlLabel,
  Checkbox,
} from '@mui/material';

import { Loader } from '../components/Loader';
import { Message } from '../components/Message';

type Params = {
  id: string;
};

type UserEditFormProps = {
  userProfile: UserProfileType;
};

const UserEditForm: React.FC<UserEditFormProps> = ({
  userProfile,
}) => {
  const [name, setName] = useState(userProfile.name);
  const [username, setUsername] = useState(userProfile.username);
  const [isAdmin, setIsAdmin] = useState(userProfile.isAdmin);

  const dispatch = useAppDispatch();

  const submitHandler = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(
      updateUserProfile({
        _id: userProfile._id,
        name,
        username,
        isAdmin,
      })
    );
  };

  return (
    <form onSubmit={submitHandler}>
      <Grid container spacing={2}>
        <Grid size={12}>
          <TextField
            fullWidth
            required
            id="name"
            label="Name"
            name="name"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Grid>
        <Grid size={12}>
          <TextField
            fullWidth
            required
            id="username"
            label="Email Address"
            name="username"
            placeholder="Enter Email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </Grid>
        <Grid
          container
          size={12}
          sx={{
            justifyContent: 'flex-end',
          }}
        >
          <FormControl component="fieldset">
            <FormControlLabel
              sx={{ mr: 0 }}
              control={
                <Checkbox
                  checked={isAdmin}
                  onChange={(e) => setIsAdmin(e.target.checked)}
                  color="primary"
                />
              }
              label="Is Admin"
            />
          </FormControl>
        </Grid>
        <Grid size={12}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
          >
            Submit
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

const UserEditPage: React.FC = () => {
  const { id } = useParams<Params>();

  const dispatch = useAppDispatch();
  const userProfile = useAppSelector(selectUserProfile);
  const loading = useAppSelector(selectUsersLoading);
  const error = useAppSelector(selectUsersError);

  const isLoaded = userProfile?._id === Number(id);

  useEffect(() => {
    if (!isLoaded) {
      dispatch(getUserProfile(Number(id)));
    }
  }, [dispatch, isLoaded, id]);

  return (
    <Container sx={{ mt: 2 }} maxWidth={false}>
      <Link to="/admin/userlist">Go Back</Link>
      <Container component="main" maxWidth="sm" sx={{ mt: 2 }}>
        <Typography component="h1" variant="h4" sx={{ mb: 2 }}>
          Edit User
        </Typography>
        {error ? (
          <Message severity="error">
            <>{error}</>
          </Message>
        ) : !userProfile || !isLoaded ? (
          <Loader />
        ) : (
          <>
            {loading && <Loader />}
            <UserEditForm
              key={userProfile._id}
              userProfile={userProfile}
            />
          </>
        )}
      </Container>
    </Container>
  );
};

export default UserEditPage;
