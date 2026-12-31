import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Checkbox, FormControlLabel, TextField } from '@mui/material';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  getUserProfile,
  updateUserProfile,
} from '../store/users/usersActions';
import {
  selectUserProfile,
  selectUsersError,
  selectUsersLoading,
  UserProfileType,
} from '../store/users/usersSlice';

import { useFields } from '../hooks/useFields';
import { AsyncContent, Form, Page } from '../ui';

const UserEditForm: React.FC<{ user: UserProfileType }> = ({
  user,
}) => {
  const { values, field } = useFields({
    name: user.name,
    username: user.username,
  });
  const [isAdmin, setIsAdmin] = useState(user.isAdmin);

  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectUsersLoading);

  return (
    <Form
      onSubmit={() =>
        dispatch(
          updateUserProfile({ _id: user._id, ...values, isAdmin })
        )
      }
      submitLabel="Submit"
      disabled={loading}
    >
      <TextField {...field('name')} required label="Name" />
      <TextField
        {...field('username')}
        required
        label="Email Address"
      />
      <FormControlLabel
        label="Is Admin"
        control={
          <Checkbox
            checked={isAdmin}
            onChange={(e) => setIsAdmin(e.target.checked)}
          />
        }
      />
    </Form>
  );
};

const UserEditPage: React.FC = () => {
  const id = Number(useParams<{ id: string }>().id);

  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUserProfile);
  const error = useAppSelector(selectUsersError);
  const isLoaded = user?._id === id;

  useEffect(() => {
    if (!isLoaded) {
      dispatch(getUserProfile(id));
    }
  }, [dispatch, isLoaded, id]);

  return (
    <Page
      title="Edit User"
      width="sm"
      action={<Link to="/admin/userlist">Back to users</Link>}
    >
      <AsyncContent loading={!isLoaded && !error} error={error}>
        {user && <UserEditForm key={user._id} user={user} />}
      </AsyncContent>
    </Page>
  );
};

export default UserEditPage;
