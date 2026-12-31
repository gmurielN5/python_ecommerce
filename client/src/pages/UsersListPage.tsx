import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';

import {
  getUsersList,
  deleteUser,
} from '../store/users/usersActions';
import {
  selectUsersList,
  selectUsersLoading,
  selectUsersError,
  UserProfileType,
} from '../store/users/usersSlice';

import { RowActions } from '../components/RowActions';
import {
  AsyncContent,
  Column,
  DataTable,
  Page,
  StatusChip,
} from '../ui';

const UsersListPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const usersList = useAppSelector(selectUsersList);
  const loading = useAppSelector(selectUsersLoading);
  const error = useAppSelector(selectUsersError);

  useEffect(() => {
    dispatch(getUsersList());
  }, [dispatch]);

  const columns: Column<UserProfileType>[] = [
    { header: 'ID', cell: (user) => user._id },
    { header: 'Name', cell: (user) => user.name },
    { header: 'Email', cell: (user) => user.email },
    {
      header: 'Role',
      cell: ({ isAdmin }) => (
        <StatusChip
          active={isAdmin}
          label={isAdmin ? 'Admin' : 'Customer'}
        />
      ),
    },
    {
      header: '',
      align: 'right',
      cell: ({ _id, name }) => (
        <RowActions
          name={name}
          editPath={`/admin/user/${_id}/edit`}
          onDelete={() => dispatch(deleteUser(_id))}
        />
      ),
    },
  ];

  return (
    <Page title="Users">
      <AsyncContent loading={loading} error={error}>
        <DataTable columns={columns} rows={usersList} />
      </AsyncContent>
    </Page>
  );
};

export default UsersListPage;
