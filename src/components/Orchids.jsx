// src/components/Orchids.jsx

import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchOrchids } from '../store/orchidThunks';
import OrchidList from './OrchidList'; // <-- SỬ DỤNG COMPONENT NÀY
import { Spinner, Alert } from 'react-bootstrap'; // <-- Thêm loading/error

export default function Orchids() {
  const dispatch = useDispatch();
  
  // Lấy state từ Redux
  const { items: orchids, status, error } = useSelector(state => state.orchids);

  useEffect(() => {
    // Chỉ gọi API nếu state là 'idle' (chưa được gọi lần nào)
    if (status === 'idle') {
      dispatch(fetchOrchids());
    }
  }, [status, dispatch]);

  // Xử lý các trạng thái
  if (status === 'loading') {
    return <div className="text-center"><Spinner animation="border" /></div>;
  }

  if (status === 'failed') {
    return <Alert variant="danger">Error loading data: {error}</Alert>;
  }

  // Khi thành công, truyền "orchids" xuống cho OrchidList
  return (
    <OrchidList orchids={orchids} />
  );
}