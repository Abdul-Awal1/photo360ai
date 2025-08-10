const ContactTableSkeleton = () => {
  return (
    <tbody className="bg-white divide-y divide-gray-100 animate-pulse">
      {[...Array(5)].map((_, idx) => (
        <tr key={idx}>
          <td className="px-4 py-3">
            <div className="h-4 w-48 bg-gray-200 rounded"></div>
          </td>
        </tr>
      ))}
    </tbody>
  );
};

export default ContactTableSkeleton;
